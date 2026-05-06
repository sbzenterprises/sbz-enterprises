import Map "mo:core/Map";
import Types "../types/inquiries";
import InquiryLib "../lib/inquiries";
import Time "mo:core/Time";

mixin (store : Map.Map<Types.InquiryId, Types.Inquiry>) {
  var nextId : Nat = 0;

  /// Submit a new inquiry. Returns confirmation with generated ID.
  public func submitInquiry(req : Types.SubmitInquiryRequest) : async Types.SubmitInquiryResponse {
    let id = nextId;
    nextId += 1;
    let inquiry = InquiryLib.create(req, id, Time.now());
    InquiryLib.add(store, inquiry);
    { id; success = true };
  };

  /// Admin: list all inquiries sorted by timestamp descending.
  public query func listInquiries() : async [Types.Inquiry] {
    InquiryLib.listSortedDesc(store);
  };

  /// Admin: delete an inquiry by ID. Returns true if deleted.
  public func deleteInquiry(id : Types.InquiryId) : async Bool {
    InquiryLib.delete(store, id);
  };

};
