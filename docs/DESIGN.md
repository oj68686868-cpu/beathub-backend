# BeatHub Database Design

## 1. Why did you reference Songs in the Playlist instead of embedding them?
**Answer:**
We used **References (Normalization)** because songs are independent entities that are shared across many users' playlists. 
1. **Redundancy:** If we embedded song data (Title, Duration) into every playlist, correcting a typo in a song title would require updating thousands of playlists.
2. **Size Limits:** MongoDB documents have a 16MB limit. A playlist embedding thousands of full song objects could eventually hit this limit. References only store the lightweight `ObjectId`.

## 2. Why did you reference the Artist in the Song model?
**Answer:**
We included a direct reference to the Artist in the Song model for **Query Efficiency**.
While we technically could find the Artist by looking up the Song's Album -> then the Album's Artist, this requires a complex "multi-hop" query or population.
By referencing the Artist directly on the Song, we can easily perform common queries like *"Get all songs by Daft Punk"* in a single, fast database operation.
