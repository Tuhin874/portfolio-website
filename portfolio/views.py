from django.shortcuts import render
from django.http import HttpResponse


def profile(request):
    return render(request, 'portfolio/profile.html')

def projects(request):
    return render(request, 'portfolio/projects.html')