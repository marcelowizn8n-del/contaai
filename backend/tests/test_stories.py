import pytest
import requests
import time

class TestStories:
    """Test story CRUD operations"""

    def test_create_story_success(self, api_client, base_url):
        """Test creating a new story"""
        story_payload = {
            "child_nickname": "TEST_Maria",
            "character_id": "char_girl",
            "character_name": "Menina Aventureira",
            "scenery_id": "scene_forest",
            "scenery_name": "Floresta Encantada",
            "act1_beginning": {
                "image_url": "https://example.com/image1.jpg",
                "image_id": "img1",
                "text": "Era uma vez uma menina na floresta..."
            },
            "act2_middle": {
                "image_url": "",
                "image_id": "",
                "text": "De repente, ela encontrou um caminho magico..."
            },
            "act3_end": {
                "image_url": "",
                "image_id": "",
                "text": "E assim, ela voltou para casa feliz."
            }
        }
        
        response = api_client.post(f"{base_url}/api/stories", json=story_payload)
        assert response.status_code == 200
        
        data = response.json()
        assert "id" in data
        assert data["child_nickname"] == "TEST_Maria"
        assert data["character_id"] == "char_girl"
        assert data["scenery_id"] == "scene_forest"
        assert data["status"] == "completed"
        assert "created_at" in data
        assert data["act1_beginning"]["text"] == story_payload["act1_beginning"]["text"]
        
        print(f"✓ Story created successfully with ID: {data['id']}")
        return data["id"]

    def test_create_and_get_story(self, api_client, base_url):
        """Test creating a story and then retrieving it via GET"""
        story_payload = {
            "child_nickname": "TEST_Joao",
            "character_id": "char_boy",
            "character_name": "Menino Astronauta",
            "scenery_id": "scene_beach",
            "scenery_name": "Praia Tropical",
            "act1_beginning": {
                "image_url": "",
                "image_id": "",
                "text": "Um dia, um menino foi a praia..."
            },
            "act2_middle": {
                "image_url": "",
                "image_id": "",
                "text": "Mas entao, ele viu algo brilhando..."
            },
            "act3_end": {
                "image_url": "",
                "image_id": "",
                "text": "No final, ele descobriu um tesouro."
            }
        }
        
        create_response = api_client.post(f"{base_url}/api/stories", json=story_payload)
        assert create_response.status_code == 200
        
        created_story = create_response.json()
        story_id = created_story["id"]
        
        time.sleep(0.5)
        
        get_response = api_client.get(f"{base_url}/api/stories")
        assert get_response.status_code == 200
        
        stories = get_response.json()
        assert isinstance(stories, list)
        
        found_story = None
        for story in stories:
            if story["id"] == story_id:
                found_story = story
                break
        
        assert found_story is not None, f"Story with ID {story_id} not found in GET response"
        assert found_story["child_nickname"] == "TEST_Joao"
        assert found_story["character_id"] == "char_boy"
        assert found_story["scenery_id"] == "scene_beach"
        
        print(f"✓ Story persisted correctly and retrieved via GET")

    def test_get_stories_returns_list(self, api_client, base_url):
        """Test that GET /api/stories returns a list"""
        response = api_client.get(f"{base_url}/api/stories")
        assert response.status_code == 200
        
        data = response.json()
        assert isinstance(data, list)
        print(f"✓ GET /api/stories returns list with {len(data)} stories")

    def test_delete_story(self, api_client, base_url):
        """Test deleting a story"""
        story_payload = {
            "child_nickname": "TEST_Delete",
            "character_id": "char_cat",
            "character_name": "Gato Magico",
            "scenery_id": "scene_lake",
            "scenery_name": "Lago Tranquilo",
            "act1_beginning": {"image_url": "", "image_id": "", "text": "Test act 1"},
            "act2_middle": {"image_url": "", "image_id": "", "text": "Test act 2"},
            "act3_end": {"image_url": "", "image_id": "", "text": "Test act 3"}
        }
        
        create_response = api_client.post(f"{base_url}/api/stories", json=story_payload)
        assert create_response.status_code == 200
        story_id = create_response.json()["id"]
        
        delete_response = api_client.delete(f"{base_url}/api/stories/{story_id}")
        assert delete_response.status_code == 200
        
        delete_data = delete_response.json()
        assert delete_data["success"] == True
        
        get_response = api_client.get(f"{base_url}/api/stories")
        stories = get_response.json()
        
        for story in stories:
            assert story["id"] != story_id, "Deleted story still exists"
        
        print(f"✓ Story deleted successfully")

    def test_story_response_no_mongodb_id(self, api_client, base_url):
        """Test that story responses don't include MongoDB _id field"""
        response = api_client.get(f"{base_url}/api/stories")
        assert response.status_code == 200
        
        stories = response.json()
        for story in stories:
            assert "_id" not in story, "MongoDB _id field should not be in response"
        
        print(f"✓ No MongoDB _id in story responses")
