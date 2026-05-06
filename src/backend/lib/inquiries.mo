import Map "mo:core/Map";
import Types "../types/inquiries";
import Int "mo:core/Int";

module {
  public type Inquiry = Types.Inquiry;
  public type InquiryId = Types.InquiryId;
  public type SubmitInquiryRequest = Types.SubmitInquiryRequest;
  public type SubmitInquiryResponse = Types.SubmitInquiryResponse;

  /// Create a new inquiry record from a request, with the given id and timestamp.
  public func create(req : SubmitInquiryRequest, id : InquiryId, timestamp : Int) : Inquiry {
    {
      id;
      name = req.name;
      email = req.email;
      phone = req.phone;
      company = req.company;
      productInterest = req.productInterest;
      message = req.message;
      timestamp;
    };
  };

  /// Add an inquiry to the store.
  public func add(store : Map.Map<InquiryId, Inquiry>, inquiry : Inquiry) {
    store.add(inquiry.id, inquiry);
  };

  /// Return all inquiries sorted by timestamp descending.
  public func listSortedDesc(store : Map.Map<InquiryId, Inquiry>) : [Inquiry] {
    let all = store.values().toArray();
    all.sort(func(a, b) = Int.compare(b.timestamp, a.timestamp));
  };

  /// Delete an inquiry by ID. Returns true if it existed.
  public func delete(store : Map.Map<InquiryId, Inquiry>, id : InquiryId) : Bool {
    let exists = store.get(id) != null;
    if (exists) { store.remove(id) };
    exists;
  };
};
