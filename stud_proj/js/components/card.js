
export async function getCards() {
    const email = 's-yazykova@bk.ru';
    try {
      const response = await fetch('./data/data.json', {
        headers: {
          email: email,
        },
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        handleErrorResponse(data);
      }
  
      return data;
    } catch (error) {
      handleError(error);
      return [];
    }
}