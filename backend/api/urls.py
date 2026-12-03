from django.urls import path
from .views import (
    ProfileView, SkillListView, ContactInfoView, ContactMessageCreateView, FooterView,
    SkillAdminListCreate, SkillAdminDetail,
    CategoryAdminListCreate, CategoryAdminDetail,
    MessageAdminList, MessageAdminDetail,
)

urlpatterns = [
    # public - site
    path('profile/', ProfileView.as_view()),
    path('skills/', SkillListView.as_view()),
    path('contact-info/', ContactInfoView.as_view()),
    path('contact/', ContactMessageCreateView.as_view()),
    path('footer/', FooterView.as_view()),
    # react admin - CRUD
    path('admin/skills/', SkillAdminListCreate.as_view()),
    path('admin/skills/<int:pk>/', SkillAdminDetail.as_view()),
    path('admin/categories/', CategoryAdminListCreate.as_view()),
    path('admin/categories/<int:pk>/', CategoryAdminDetail.as_view()),
    path('admin/messages/', MessageAdminList.as_view()),
    path('admin/messages/<int:pk>/', MessageAdminDetail.as_view()),
]
