
import axios from "axios";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};


const fetchPosts = async (): Promise<Post[]> => {
  const response = await axios.get<Post[]>("https://jsonplaceholder.typicode.com/posts");
  return response.data;
};

const logThreePosts = async (): Promise<void> => {
    const posts = await fetchPosts();
    for (let i = 0; i < 3; i++) {
        console.log(posts[i].title); 
        console.log(posts[i].body); 
    }
};

logThreePosts();