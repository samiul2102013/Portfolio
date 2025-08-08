from django.contrib import admin
from django.urls import path, include
from rest_framework import routers
from projects.views import ProjectViewSet
from skills.views import SkillViewSet
from contact.views import ContactMessageViewSet

router = routers.DefaultRouter()
router.register(r'projects', ProjectViewSet)
router.register(r'skills', SkillViewSet)
router.register(r'contact', ContactMessageViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]
