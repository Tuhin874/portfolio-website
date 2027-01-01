from django.urls import path
from . import views

urlpatterns = [
    path('', views.profile, name='profile'),
    path('projects/', views.projects, name='projects'),
]