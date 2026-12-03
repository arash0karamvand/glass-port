from rest_framework import generics, serializers
from rest_framework.permissions import AllowAny
from .models import Profile, SkillCategory, Skill, ContactInfo, ContactMessage, FooterSettings
from .serializers import (
    ProfileSerializer, SkillCategorySerializer, SkillSerializer,
    ContactInfoSerializer, ContactMessageSerializer, FooterSerializer
)

# ---------- public (site) ----------
class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = ProfileSerializer
    permission_classes = [AllowAny]
    def get_object(self):
        return Profile.objects.first()

class SkillListView(generics.ListAPIView):
    queryset = SkillCategory.objects.prefetch_related('skills').order_by('order')
    serializer_class = SkillCategorySerializer
    permission_classes = [AllowAny]

class ContactInfoView(generics.RetrieveUpdateAPIView):
    serializer_class = ContactInfoSerializer
    permission_classes = [AllowAny]
    def get_object(self):
        return ContactInfo.objects.first()

class ContactMessageCreateView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [AllowAny]

class FooterView(generics.RetrieveUpdateAPIView):
    serializer_class = FooterSerializer
    permission_classes = [AllowAny]
    def get_object(self):
        return FooterSettings.objects.first()

# ---------- react admin (CRUD) ----------
class SkillAdminListCreate(generics.ListCreateAPIView):
    queryset = Skill.objects.all().order_by('order')
    serializer_class = SkillSerializer
    permission_classes = [AllowAny]

class SkillAdminDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer
    permission_classes = [AllowAny]

class CategoryAdminListCreate(generics.ListCreateAPIView):
    queryset = SkillCategory.objects.all().order_by('order')
    serializer_class = SkillCategorySerializer
    permission_classes = [AllowAny]

class CategoryAdminDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = SkillCategory.objects.all()
    serializer_class = SkillCategorySerializer
    permission_classes = [AllowAny]

class MessageAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'email', 'message', 'created_at', 'is_read']

class MessageAdminList(generics.ListAPIView):
    queryset = ContactMessage.objects.all().order_by('-created_at')
    serializer_class = MessageAdminSerializer
    permission_classes = [AllowAny]

class MessageAdminDetail(generics.RetrieveUpdateDestroyAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = MessageAdminSerializer
    permission_classes = [AllowAny]
