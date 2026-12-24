/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  // 글은 제목.html 로 나가야 지금 주소와 같다. 글이 아닌 페이지는 postbuild가 X/index.html 로 옮긴다.
  trailingSlash: false,
  images: { unoptimized: true },
  reactStrictMode: true,
};
