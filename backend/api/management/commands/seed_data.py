from django.core.management.base import BaseCommand
from api.models import Profile, SkillCategory, Skill, ContactInfo, FooterSettings

class Command(BaseCommand):
    help = 'Seed initial data'
    def handle(self, *args, **kwargs):
        Profile.objects.get_or_create(id=1, defaults={
            'name': 'Arash Karamvand',
            'status_text': 'Available for new projects',
            'title': 'Building scalable web apps & modern interfaces.',
            'bio': "I'm Arash Karamvand, a Full-Stack Developer specializing in Python, Django, and React",
            'floating_tag1': 'Django & React',
            'floating_tag2': 'Full-Stack Dev',
        })
        data = {
            'frontend': {'label': 'Frontend', 'skills': [
                ('React.js', 'Expert', 95), ('JavaScript (ES6+)', 'Advanced', 90),
                ('Vite & Architecture', 'Advanced', 88), ('HTML5 & Semantic Web', 'Expert', 96)]},
            'ui': {'label': 'UI & Styling', 'skills': [
                ('CSS Modules / Architecture', 'Expert', 95), ('Responsive & Mobile-First', 'Expert', 96),
                ('Liquid Glass & Micro-UI', 'Advanced', 92), ('Tailwind CSS', 'Advanced', 85)]},
            'tools': {'label': 'Backend & Tools', 'skills': [
                ('Python & Data Scripts', 'Advanced', 86), ('RESTful APIs', 'Advanced', 88),
                ('Git & GitHub', 'Advanced', 90), ('Linux & Server Setup', 'Intermediate', 80)]},
        }
        for i, (slug, val) in enumerate(data.items()):
            cat, _ = SkillCategory.objects.get_or_create(slug=slug, defaults={'label': val['label'], 'order': i})
            for j, (n,l,p) in enumerate(val['skills']):
                Skill.objects.get_or_create(name=n, category=cat, defaults={'level': l, 'percent': p, 'order': j})

        ContactInfo.objects.get_or_create(id=1, defaults={
            'email': 'arash@example.com', 'github_url': 'https://github.com',
            'github_label': 'github.com/arashkaramvand',
            'linkedin_url': 'https://linkedin.com', 'linkedin_label': 'linkedin.com/in/arashkaramvand',
        })
        FooterSettings.objects.get_or_create(id=1)
        self.stdout.write(self.style.SUCCESS('Seed done'))