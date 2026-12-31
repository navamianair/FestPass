
from django.urls import path
from .views import (
    SessionListView,
    BookingCreateView,
    BookingListView,
    BookingDeleteView,
    SessionCreateView,
    SessionUpdateView,
    LoginView,
    RegisterView,
)

urlpatterns = [
    path('sessions/', SessionListView.as_view(), name='session-list'),
    path('sessions/create/', SessionCreateView.as_view(), name='session-create'),
    path('bookings/', BookingCreateView.as_view(), name='booking-create'),
    path('my-bookings/', BookingListView.as_view(), name='my-bookings'),
    path('bookings/<int:pk>/cancel/', BookingDeleteView.as_view(), name='booking-cancel'),
    path('sessions/<int:pk>/', SessionUpdateView.as_view(), name='session-update'),
    path('login/', LoginView.as_view(), name='login'),
path('register/', RegisterView.as_view(), name='register'),
]
