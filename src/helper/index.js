
export const formatMoney = (value) => {
  return Number((value)).toLocaleString()
}

export const extractValue = (objArray = [], key) => {
  if(objArray.length === 0) return []
  return objArray.map(a => a[key]);
}