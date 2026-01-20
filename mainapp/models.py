
from django.db import models
from django.core.validators import MaxLengthValidator

class InsuranceApplication(models.Model):
	user_name = models.CharField(max_length=255)
	user_email = models.EmailField()
	user_phone = models.CharField(max_length=20)
	selected_risks = models.JSONField(help_text="Stored as list of risk IDs")
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self):
		return f"Application by {self.user_name} - {self.created_at.strftime('%Y-%m-%d')}"

class PropertyDetail(models.Model):
	OBJECT_TYPES = [
		('Dzīvoklis', 'Dzīvoklis'),
		('Dzīvojamā ēka', 'Dzīvojamā ēka'),
		('Saimniecības ēka', 'Saimniecības ēka'),
		('Palīgēka', 'Palīgēka (Garāža, u.c.)'),
	]
    
	LEGAL_STATUS = [
		('Fiziska persona', 'Fiziska persona'),
		('Juridiska persona', 'Juridiska persona'),
	]

	application = models.ForeignKey(InsuranceApplication, related_name='properties', on_delete=models.CASCADE)
	object_type = models.CharField(max_length=50, choices=OBJECT_TYPES)
	legal_status = models.CharField(max_length=50, choices=LEGAL_STATUS)
	owner_name = models.CharField(max_length=120, validators=[MaxLengthValidator(120)])
	property_area = models.DecimalField(max_digits=10, decimal_places=2)
	build_year_range = models.CharField(max_length=50)
	renovation_year_range = models.CharField(max_length=50)
	total_floors = models.IntegerField(null=True, blank=True)
	current_floor = models.IntegerField(null=True, blank=True)
	is_inhabited = models.BooleanField(default=True)
	has_losses = models.BooleanField(default=False)
	has_movable_property = models.BooleanField(default=False)
	has_valuable_property = models.BooleanField(default=False)
	risk_factors = models.JSONField(default=dict)

	def __str__(self):
		return f"{self.object_type} for {self.application.user_name}"
