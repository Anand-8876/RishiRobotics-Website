from rest_framework import serializers
from .models import Category, Article

class CategorySerializer(serializers.ModelSerializer):
    articles = serializers.SerializerMethodField()

    def get_articles(self, obj):
        # We only return published articles nested within the category
        published_articles = obj.article_set.filter(is_published=True).order_by('order_index')
        return ArticleListSerializer(published_articles, many=True).data

    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'icon', 'difficulty_level', 'order_index', 'color', 'articles']

# 3. Existing Serializers (No changes needed below)
class ArticleListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = ['id', 'title', 'slug', 'category', 'created_at', 'is_published', 'duration_minutes', 'content']

class ArticleDetailSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    
    class Meta:
        model = Article
        fields = '__all__'