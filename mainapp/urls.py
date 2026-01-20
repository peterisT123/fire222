from django.urls import path
from .views import InsuranceApplicationListCreateView, PropertyDetailListCreateView

urlpatterns = [
    path('applications/', InsuranceApplicationListCreateView.as_view(), name='application-list-create'),
    path('properties/', PropertyDetailListCreateView.as_view(), name='property-list-create'),
]
