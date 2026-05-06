module {
  public type InquiryId = Nat;

  public type Inquiry = {
    id : InquiryId;
    name : Text;
    email : Text;
    phone : Text;
    company : Text;
    productInterest : Text;
    message : Text;
    timestamp : Int;
  };

  public type SubmitInquiryRequest = {
    name : Text;
    email : Text;
    phone : Text;
    company : Text;
    productInterest : Text;
    message : Text;
  };

  public type SubmitInquiryResponse = {
    id : InquiryId;
    success : Bool;
  };
};
