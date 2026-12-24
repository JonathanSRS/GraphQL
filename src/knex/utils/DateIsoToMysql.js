export const createDate = (dateIsoToMysql) => {
  let date;
  if(!dateIsoToMysql) {
    date = new Date();
  } else {
    date = new Date(dateIsoToMysql);
  }
  return date.toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'medium',
  });
};

export const dateIsoToMysql = (dateIsoToMysql) => {
  const dateArg = createDate(dateIsoToMysql);
  const [date, time] = dateArg.split(' ');
  const [day, month, year] = date.split('/');
  return `${year}-${month}-${day}`;
};
