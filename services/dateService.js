import moment from "moment";

export default function dateService() {
  const compareNowIsSameOrBeforeDate = (date) => {
    let now = moment();
    let expired_at = moment(date);
    return now.isSameOrBefore(expired_at);
  };

  const compareNowIsBeforeDate = (date) => {
    let now = moment();
    let expired_at = moment(date);
    return now.isBefore(expired_at);
  };

  const compareNowIsAfterDate = (date) => {
    let now = moment();
    let expired_at = moment(date);
    return now.isAfter(expired_at);
  };

  const compareNowIsSameOrAfterDate = (date) => {
    let now = moment();
    let expired_at = moment(date);
    return now.isSameOrAfter(expired_at);
  };
  return {
    compareNowIsSameOrBeforeDate,
    compareNowIsBeforeDate,
    compareNowIsSameOrAfterDate,
    compareNowIsAfterDate,
  };
}
