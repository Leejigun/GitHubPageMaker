// Jekyll의 /:title 규칙(pretty)을 그대로 따른다. 지금 라이브 주소와 같아야 하기 때문이다.
// 날짜 접두사(월·일이 한 자리여도 됨)를 떼고, 허용 문자 밖은 -로, 연속 -는 하나로, 양끝 -는 뗀다.
export const slugOf = (file) =>
  file
    .replace(/^\d{4}-\d{1,2}-\d{1,2}-/, "")
    .replace(/\.md$/, "")
    .normalize("NFC")
    .replace(/[^\p{M}\p{L}\p{Nd}._~!$&'()+,;=@-]+/gu, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
