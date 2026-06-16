from django.shortcuts import render
from django.http import JsonResponse
from .models import Message
def greet(request):
   
    messages=Message.objects.all().values('text','created_at')
    return JsonResponse(list(messages),safe=False)
def hello(request):
    return JsonResponse({"message":'hello from django'})
