from rest_framework import serializers
from .models import Profile, SkillCategory, Skill, ContactInfo, ContactMessage, FooterSettings

class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = ['id', 'name', 'status_text', 'title', 'bio', 'avatar', 'floating_tag1', 'floating_tag2']

class SkillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ['id', 'name', 'level', 'percent']

class SkillCategorySerializer(serializers.ModelSerializer):
    skills = SkillSerializer(many=True, read_only=True)
    class Meta:
        model = SkillCategory
        fields = ['id', 'slug', 'label', 'skills']

class ContactInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactInfo
        fields = '__all__'

class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'message']

class FooterSerializer(serializers.ModelSerializer):
    class Meta:
        model = FooterSettings
        fields = ['id', 'name', 'year', 'suffix']