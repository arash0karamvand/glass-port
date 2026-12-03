from django.db import models

class Profile(models.Model):
    name = models.CharField(max_length=100, default="Arash Karamvand")
    status_text = models.CharField(max_length=100, default="Available for new projects")
    title = models.CharField(max_length=200, default="Building scalable web apps & modern interfaces.")
    bio = models.TextField(default="I'm Arash Karamvand, a Full-Stack Developer specializing in Python, Django, and React—crafting high-performance systems with clean architecture.")
    avatar = models.ImageField(upload_to='avatar/', blank=True, null=True)
    floating_tag1 = models.CharField(max_length=50, default="Django & React")
    floating_tag2 = models.CharField(max_length=50, default="Full-Stack Dev")
    def __str__(self): return self.name

class SkillCategory(models.Model):
    slug = models.SlugField(unique=True) # frontend, ui, tools
    label = models.CharField(max_length=50) # Frontend, UI & Styling ...
    order = models.IntegerField(default=0)
    def __str__(self): return self.label

class Skill(models.Model):
    category = models.ForeignKey(SkillCategory, on_delete=models.CASCADE, related_name='skills')
    name = models.CharField(max_length=100) # React.js
    level = models.CharField(max_length=30, default="Advanced") # Expert, Advanced...
    percent = models.IntegerField(default=80)
    order = models.IntegerField(default=0)
    def __str__(self): return f"{self.name} ({self.category.label})"

class ContactInfo(models.Model):
    tag = models.CharField(max_length=50, default="Get in Touch")
    heading = models.CharField(max_length=200, default="Let's Build Something Great Together")
    description = models.TextField(default="Have a project in mind, looking for a full-stack developer, or just want to say hi? Feel free to reach out!")
    email = models.EmailField(default="arash@example.com")
    github_url = models.URLField(default="https://github.com")
    github_label = models.CharField(max_length=100, default="github.com/arashkaramvand")
    linkedin_url = models.URLField(default="https://linkedin.com")
    linkedin_label = models.CharField(max_length=100, default="linkedin.com/in/arashkaramvand")
    def __str__(self): return "Contact Info"

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)
    def __str__(self): return f"{self.name} - {self.email}"

class FooterSettings(models.Model):
    name = models.CharField(max_length=100, default="Arash Karamvand")
    year = models.IntegerField(default=2026)
    suffix = models.CharField(max_length=200, default="Crafted with clean code & Liquid Glass.")
    def __str__(self): return f"Footer {self.year}"