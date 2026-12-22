from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse

def api_root(request):
    return JsonResponse({"message": "Rishi Robotics API is running smoothly!", "version": "v1", "endpoints": "/api/v1/"})

urlpatterns = [
    path('', api_root, name='api-root'),
    path('admin/', admin.site.urls),
    path('api/v1/', include('apps.content.urls')),
    path('markdownx/', include('markdownx.urls')), # <--- Add this for the editor
]

# This helper allows Django to serve images during development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
