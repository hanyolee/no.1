import axios from "axios";

console.log("axios를 만들어 볼께 코드잇아");


function getArticleList(page, pageSize, keyworld) {
	let url = `https://panda-market-api-crud.vercel.app/articles?page=${page}&pageSize=${pageSize}&orderBy=recent&keyword=${keyworld}`;
	
	return axios.get(url).then((response) => response.data.list).then(console.log);
}

getArticleList(1, 3, "컴퓨터");
