from django.contrib.auth import get_user_model
from rest_framework import serializers
from .models import Session, Booking


class SessionSerializer(serializers.ModelSerializer):
    seats_left = serializers.SerializerMethodField()

    class Meta:
        model = Session
        fields = '__all__'

    def validate(self, data):
        starts_at = data.get(
            'starts_at',
            self.instance.starts_at if self.instance else None
        )

        ends_at = data.get(
            'ends_at',
            self.instance.ends_at if self.instance else None
        )

        capacity = data.get(
            'capacity',
            self.instance.capacity if self.instance else None
        )

        if starts_at and ends_at and starts_at >= ends_at:
            raise serializers.ValidationError(
                "End time must be later than start time."
            )

        if self.instance and capacity is not None:
            current_bookings = Booking.objects.filter(
    session=self.instance,
    status='booked'
).count()

            if capacity < current_bookings:
                raise serializers.ValidationError(
                    "Capacity cannot be less than the current number of bookings."
                )

        return data

    def get_seats_left(self, obj):
        booked_count = Booking.objects.filter(
    session=obj,
    status='booked'
).count()
        return max(obj.capacity - booked_count, 0)



class BookingSerializer(serializers.ModelSerializer):

    class Meta:
        model = Booking
        fields = ['id', 'student', 'session', 'status']
        read_only_fields = ['student', 'status']

    def validate_session(self, value):
        request = self.context.get('request')
        student = request.user

        already_booked = Booking.objects.filter(
            student=student,
            session=value,
            status='booked'
        ).exists()

        if already_booked:
            raise serializers.ValidationError(
                "You have already booked this session."
            )

        current_bookings = Booking.objects.filter(
    session=value,
    status='booked'
).count()
        if current_bookings >= value.capacity:
            raise serializers.ValidationError(
                "Sorry, this session is fully booked."
            )

        overlapping_booking = Booking.objects.filter(
            student=student,
            status='booked',
            session__starts_at__lt=value.ends_at,
            session__ends_at__gt=value.starts_at
        ).exists()

        if overlapping_booking:
            raise serializers.ValidationError(
                "You already have a booking during this time."
            )

        return value

User = get_user_model()


class RegistrationSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    password_confirm = serializers.CharField(
        write_only=True
    )

    class Meta:
        model = User
        fields = ['username', 'password', 'password_confirm']

    def validate(self, data):

        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError(
                "Passwords do not match."
            )

        return data

    def create(self, validated_data):

        validated_data.pop('password_confirm')

        user = User.objects.create_user(
            username=validated_data['username'],
            password=validated_data['password']
        )

        return user
