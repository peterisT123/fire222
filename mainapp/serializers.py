from rest_framework import serializers
from .models import InsuranceApplication, PropertyDetail

class PropertyDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyDetail
        fields = '__all__'
        extra_kwargs = {'application': {'required': False}}

class InsuranceApplicationSerializer(serializers.ModelSerializer):
    properties = PropertyDetailSerializer(many=True)

    class Meta:
        model = InsuranceApplication
        fields = ['id', 'user_name', 'user_email', 'user_phone', 'selected_risks', 'properties']

    def create(self, validated_data):
        properties_data = validated_data.pop('properties')
        application = InsuranceApplication.objects.create(**validated_data)
        for property_data in properties_data:
            PropertyDetail.objects.create(application=application, **property_data)
        return application
