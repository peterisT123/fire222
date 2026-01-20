
from rest_framework import generics
from .models import InsuranceApplication, PropertyDetail
from .serializers import InsuranceApplicationSerializer, PropertyDetailSerializer

class InsuranceApplicationListCreateView(generics.ListCreateAPIView):
	queryset = InsuranceApplication.objects.all()
	serializer_class = InsuranceApplicationSerializer

class PropertyDetailListCreateView(generics.ListCreateAPIView):
	queryset = PropertyDetail.objects.all()
	serializer_class = PropertyDetailSerializer
