from django.contrib import admin
from .models import Profile, SkillCategory, Skill, ContactInfo, ContactMessage, FooterSettings

admin.site.site_header = "Arash — Liquid Glass Admin"
admin.site.site_title = "Arash Admin"
admin.site.index_title = "مدیریت محتوا"

class SkillInline(admin.TabularInline):
    model = Skill
    extra = 1

@admin.register(SkillCategory)
class SkillCategoryAdmin(admin.ModelAdmin):
    list_display = ['label', 'slug', 'order']
    inlines = [SkillInline]

@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'level', 'percent']
    list_filter = ['category', 'level']
    list_editable = ['percent', 'level']
    search_fields = ['name']

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'created_at', 'is_read']
    list_filter = ['is_read']
    readonly_fields = ['created_at']
    search_fields = ['name', 'email']

admin.site.register(Profile)
admin.site.register(ContactInfo)
admin.site.register(FooterSettings)