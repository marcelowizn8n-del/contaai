import pytest
import requests

class TestHealth:
    """Health check and basic API connectivity tests"""

    def test_api_root_endpoint(self, api_client, base_url):
        """Test that API root endpoint is accessible"""
        response = api_client.get(f"{base_url}/api/")
        assert response.status_code == 200
        
        data = response.json()
        assert "message" in data
        assert "version" in data
        assert data["message"] == "Story Builder API"
        print(f"✓ API root endpoint working: {data}")
