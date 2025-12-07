export const numberWithCommas = (x: any) => {
  return x ? x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') : '';
};

export const getBid = (bids: any[], type: 'high' | 'low') => {
  if (!bids?.length) return 0;

  if (type === 'high') {
    return Math.max(...bids.map(o => parseFloat(o.bidAmount)));
  }

  if (type === 'low') {
    return Math.min(...bids.map(o => parseFloat(o.bidAmount)));
  }

  return 0;
};

export const getCarDetails = (data: any) => {
  let res = '';
  if (data?.mileage) {
    if (data?.exactMileage) {
      res += numberWithCommas(data?.exactMileage) + ' KM';
    } else {
      res += numberWithCommas(data?.mileage) + ' KM';
    }
  }
  if (data?.engine) {
    res += ' | ' + data?.engine + ' L';
  }
  if (data?.bodyType) {
    res += ' | ' + data?.bodyType;
  }
  return res;
};
