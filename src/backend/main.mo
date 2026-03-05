import List "mo:core/List";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
  };

  type ConsultationRequest = {
    name : Text;
    phone : Text;
    preferredDateTime : Text;
    serviceType : Text;
  };

  let contactSubmissions = List.empty<ContactSubmission>();
  let consultationRequests = List.empty<ConsultationRequest>();

  public shared ({ caller }) func submitContact(name : Text, email : Text, phone : Text, message : Text) : async () {
    let submission : ContactSubmission = {
      name;
      email;
      phone;
      message;
    };

    contactSubmissions.add(submission);
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    contactSubmissions.toArray();
  };

  public shared ({ caller }) func submitConsultation(name : Text, phone : Text, preferredDateTime : Text, serviceType : Text) : async () {
    let request : ConsultationRequest = {
      name;
      phone;
      preferredDateTime;
      serviceType;
    };

    consultationRequests.add(request);
  };

  public query ({ caller }) func getAllConsultationRequests() : async [ConsultationRequest] {
    consultationRequests.toArray();
  };
};
