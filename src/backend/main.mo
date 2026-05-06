import Map "mo:core/Map";
import Types "types/inquiries";
import InquiriesApi "mixins/inquiries-api";

actor {
  let inquiryStore = Map.empty<Types.InquiryId, Types.Inquiry>();
  include InquiriesApi(inquiryStore);
};
