const getMessages = async () => {
  let response = await fetch("/messages");
  let json = await response.json();
};
