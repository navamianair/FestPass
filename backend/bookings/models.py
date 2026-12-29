from django.conf import settings
from django.db import models


class Session(models.Model):
    title = models.CharField(max_length=150)
    venue = models.CharField(max_length=100)
    starts_at = models.DateTimeField()
    ends_at = models.DateTimeField()
    capacity = models.PositiveIntegerField()

    def __str__(self):
        return self.title


class Booking(models.Model):
    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    session = models.ForeignKey(
        Session,
        on_delete=models.CASCADE
    )

    def __str__(self):
        return f"{self.student} - {self.session}"