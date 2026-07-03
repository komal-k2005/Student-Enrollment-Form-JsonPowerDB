const DB_NAME = "SCHOOL-DB";
const REL_NAME = "STUDENT-TABLE";
const BASE_URL = "http://api.login2explore.com:5577";
const IRL_URI = "/api/irl";
const IML_URI = "/api/iml";

// We'll store the record number here when a record is found so we can update it later.
let currentRecNo = null;

// Helper to get the connection token from the UI
function getToken() {
    return $("#jpdbToken").val().trim();
}

// Resets the form to its initial state (Step-2)
function resetForm() {
    $("#enrollmentForm")[0].reset();
    
    // Enable primary key, disable others
    $("#rollNo").prop("disabled", false);
    $("#fullName").prop("disabled", true);
    $("#class").prop("disabled", true);
    $("#birthDate").prop("disabled", true);
    $("#address").prop("disabled", true);
    $("#enrollmentDate").prop("disabled", true);
    
    // Disable buttons
    $("#btnSave").prop("disabled", true);
    $("#btnUpdate").prop("disabled", true);
    $("#btnReset").prop("disabled", true);
    
    currentRecNo = null;
    $("#rollNo").focus();
}

// Checks if the Roll No exists in the database
function checkRollNo() {
    const rollNo = $("#rollNo").val().trim();
    if (rollNo === "") return; // Do nothing if empty
    
    const token = getToken();
    if (!token) {
        alert("Please enter the JsonPowerDB Connection Token first.");
        $("#rollNo").focus();
        return;
    }
    
    const jsonObj = JSON.stringify({
        "Roll-No": rollNo
    });
    
    // Create GET request
    const getReqStr = createGET_BY_KEYRequest(token, DB_NAME, REL_NAME, jsonObj, true, true);
    
    // Execute Request synchronously
    jQuery.ajaxSetup({async: false});
    const resultObj = executeCommandAtGivenBaseUrl(getReqStr, BASE_URL, IRL_URI);
    jQuery.ajaxSetup({async: true});
    
    if (resultObj.status === 400) {
        // Record does NOT exist in DB
        $("#btnSave").prop("disabled", false);
        $("#btnReset").prop("disabled", false);
        
        // Enable data entry fields
        $("#fullName").prop("disabled", false).focus();
        $("#class").prop("disabled", false);
        $("#birthDate").prop("disabled", false);
        $("#address").prop("disabled", false);
        $("#enrollmentDate").prop("disabled", false);
        
    } else if (resultObj.status === 200) {
        // Record exists in DB
        const data = JSON.parse(resultObj.data);
        currentRecNo = data.rec_no;
        const record = data.record;
        
        // Populate fields
        $("#fullName").val(record["Full-Name"]);
        $("#class").val(record["Class"]);
        $("#birthDate").val(record["Birth-Date"]);
        $("#address").val(record["Address"]);
        $("#enrollmentDate").val(record["Enrollment-Date"]);
        
        // Disable primary key, enable others
        $("#rollNo").prop("disabled", true);
        $("#fullName").prop("disabled", false).focus();
        $("#class").prop("disabled", false);
        $("#birthDate").prop("disabled", false);
        $("#address").prop("disabled", false);
        $("#enrollmentDate").prop("disabled", false);
        
        // Enable update/reset buttons
        $("#btnUpdate").prop("disabled", false);
        $("#btnReset").prop("disabled", false);
    }
}

// Validates the form fields and returns a JSON string if valid
function validateData() {
    const rollNo = $("#rollNo").val().trim();
    const fullName = $("#fullName").val().trim();
    const studentClass = $("#class").val().trim();
    const birthDate = $("#birthDate").val().trim();
    const address = $("#address").val().trim();
    const enrollmentDate = $("#enrollmentDate").val().trim();
    
    if (rollNo === "") {
        alert("Roll No is required.");
        $("#rollNo").focus();
        return "";
    }
    if (fullName === "") {
        alert("Full Name is required.");
        $("#fullName").focus();
        return "";
    }
    if (studentClass === "") {
        alert("Class is required.");
        $("#class").focus();
        return "";
    }
    if (birthDate === "") {
        alert("Birth Date is required.");
        $("#birthDate").focus();
        return "";
    }
    if (address === "") {
        alert("Address is required.");
        $("#address").focus();
        return "";
    }
    if (enrollmentDate === "") {
        alert("Enrollment Date is required.");
        $("#enrollmentDate").focus();
        return "";
    }
    
    const jsonStrObj = {
        "Roll-No": rollNo,
        "Full-Name": fullName,
        "Class": studentClass,
        "Birth-Date": birthDate,
        "Address": address,
        "Enrollment-Date": enrollmentDate
    };
    
    return JSON.stringify(jsonStrObj);
}

// Saves a new record to the DB
function saveData() {
    const jsonStr = validateData();
    if (jsonStr === "") return;
    
    const token = getToken();
    const putReqStr = createPUTRequest(token, jsonStr, DB_NAME, REL_NAME);
    
    jQuery.ajaxSetup({async: false});
    const resultObj = executeCommandAtGivenBaseUrl(putReqStr, BASE_URL, IML_URI);
    jQuery.ajaxSetup({async: true});
    
    if (resultObj.status === 200) {
        alert("Data saved successfully!");
        resetForm();
    } else {
        alert("Error saving data: " + resultObj.message);
    }
}

// Updates an existing record in the DB
function updateData() {
    const jsonStr = validateData();
    if (jsonStr === "") return;
    
    const token = getToken();
    const updateReqStr = createUPDATERecordRequest(token, jsonStr, DB_NAME, REL_NAME, currentRecNo);
    
    jQuery.ajaxSetup({async: false});
    const resultObj = executeCommandAtGivenBaseUrl(updateReqStr, BASE_URL, IML_URI);
    jQuery.ajaxSetup({async: true});
    
    if (resultObj.status === 200) {
        alert("Data updated successfully!");
        resetForm();
    } else {
        alert("Error updating data: " + resultObj.message);
    }
}

// Initialize event listeners
$(document).ready(function() {
    // When the user leaves the Roll No input, check if it exists in DB
    $("#rollNo").on("blur", checkRollNo);
    
    // Set initial focus
    $("#rollNo").focus();
});
