import pytest
import requests

class TestArtAssets:
    """Test GET /api/art-assets endpoint"""

    def test_get_art_assets_success(self, api_client, base_url):
        """Test that art-assets endpoint returns characters and sceneries"""
        response = api_client.get(f"{base_url}/api/art-assets")
        assert response.status_code == 200
        
        data = response.json()
        assert "characters" in data
        assert "sceneries" in data
        print(f"✓ Art assets endpoint returned data")

    def test_art_assets_has_6_characters(self, api_client, base_url):
        """Test that exactly 6 characters are returned"""
        response = api_client.get(f"{base_url}/api/art-assets")
        assert response.status_code == 200
        
        data = response.json()
        characters = data["characters"]
        assert len(characters) == 6
        print(f"✓ Found 6 characters")

    def test_art_assets_has_6_sceneries(self, api_client, base_url):
        """Test that exactly 6 sceneries are returned"""
        response = api_client.get(f"{base_url}/api/art-assets")
        assert response.status_code == 200
        
        data = response.json()
        sceneries = data["sceneries"]
        assert len(sceneries) == 6
        print(f"✓ Found 6 sceneries")

    def test_character_structure(self, api_client, base_url):
        """Test that characters have required fields"""
        response = api_client.get(f"{base_url}/api/art-assets")
        assert response.status_code == 200
        
        data = response.json()
        characters = data["characters"]
        
        for char in characters:
            assert "id" in char
            assert "name" in char
            assert "emoji" in char
            assert "category" in char
            assert "background_color" in char
            assert char["category"] == "character"
            assert isinstance(char["id"], str)
            assert isinstance(char["name"], str)
            assert isinstance(char["emoji"], str)
            assert isinstance(char["background_color"], str)
        
        print(f"✓ All characters have correct structure")

    def test_scenery_structure(self, api_client, base_url):
        """Test that sceneries have required fields including image_url"""
        response = api_client.get(f"{base_url}/api/art-assets")
        assert response.status_code == 200
        
        data = response.json()
        sceneries = data["sceneries"]
        
        for scene in sceneries:
            assert "id" in scene
            assert "name" in scene
            assert "emoji" in scene
            assert "category" in scene
            assert "image_url" in scene
            assert "background_color" in scene
            assert scene["category"] == "scenery"
            assert isinstance(scene["id"], str)
            assert isinstance(scene["name"], str)
            assert isinstance(scene["emoji"], str)
            assert isinstance(scene["image_url"], str)
            assert isinstance(scene["background_color"], str)
            assert scene["image_url"].startswith("https://")
        
        print(f"✓ All sceneries have correct structure with image URLs")
