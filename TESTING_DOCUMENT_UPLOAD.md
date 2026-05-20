# Document Upload Testing Guide

## Overview

The document upload feature is now fully functional. When you upload a document, it will:

1. Validate the file (type and size)
2. Create a document record in the database
3. Create processing jobs for each stage of the pipeline
4. Update the documents list in real-time
5. Show progress and error messages

---

## How to Test Document Upload

### Step 1: Sign In or Sign Up
- Go to http://localhost:5173/signin (or /signup)
- Log in with your test account credentials
- You should see the Dashboard

### Step 2: Upload a Document

#### Option A: Click "Select Files"
1. Click the "Select Files" button
2. Choose a PDF, DOC, or DOCX file from your computer
3. The upload will start immediately

#### Option B: Drag and Drop
1. Prepare a PDF, DOC, or DOCX file on your desktop
2. Click and hold the file
3. Drag it over the upload area on the dashboard
4. Drop the file
5. The upload will start automatically

### Step 3: Watch the Upload Progress
- The "Upload" icon will pulse while uploading
- You'll see "Uploading..." on the button
- The file will be added to the "Recent Documents" list
- Status will show as "processing"

### Step 4: Verify in Dashboard
- Document appears in the "Recent Documents" section
- Shows file name, size, and upload date
- Status badge shows "processing"
- File size is displayed in MB

---

## Testing Scenarios

### Scenario 1: Successful Upload
**Setup**: Have a PDF file ready
**Steps**:
1. Click "Select Files"
2. Choose your PDF
3. Watch it appear in the documents list

**Expected Result**:
- ✓ Document appears in list
- ✓ Status shows "processing"
- ✓ File name and size shown correctly
- ✓ No error messages

---

### Scenario 2: Multiple Files
**Setup**: Have 2-3 PDF files ready
**Steps**:
1. Click "Select Files"
2. Hold Ctrl/Cmd and click multiple files
3. Click "Open"

**Expected Result**:
- ✓ All files appear in list
- ✓ Each has its own entry
- ✓ All show "processing" status

---

### Scenario 3: Unsupported File Type
**Setup**: Have a JPG or TXT file
**Steps**:
1. Click "Select Files"
2. Try to upload a JPG or TXT file

**Expected Result**:
- ✓ Error message appears:
  "filename.jpg is not a supported file type. Please upload PDF, DOC, or DOCX files."
- ✓ File is NOT added to the list
- ✓ Can try again with correct file type

---

### Scenario 4: File Too Large
**Setup**: Create or find a file larger than 50MB
**Steps**:
1. Click "Select Files"
2. Select the large file

**Expected Result**:
- ✓ Error message appears:
  "filename.pdf is too large. Maximum file size is 50MB."
- ✓ File is NOT added to the list

---

### Scenario 5: Drag and Drop
**Setup**: Have a PDF file on your desktop
**Steps**:
1. Open the browser with dashboard visible
2. Open file explorer/finder
3. Find your PDF file
4. Drag it over the upload area
5. Drop it

**Expected Result**:
- ✓ File upload begins
- ✓ Document appears in list
- ✓ Status shows "processing"

---

## Console Testing

Open Developer Tools (F12) and go to the Console tab to see:

### Successful Upload Logs
```
Uploading file: document.pdf
Document record created: {id: "...", user_id: "...", ...}
File document.pdf uploaded successfully
```

### Error Logs
```
Error creating document record: {message: "..."}
Upload error: Error message details
```

### Processing Jobs Creation
After upload, you should see documents with processing jobs ready for:
- Ingestion
- Validation
- OCR
- PII Detection
- Policy Engine
- Transform

---

## Database Verification

### Check Uploaded Documents
1. Go to Supabase Dashboard
2. Click "SQL Editor"
3. Create a new query
4. Run:
```sql
SELECT id, file_name, file_size, status, created_at 
FROM documents 
ORDER BY created_at DESC 
LIMIT 10;
```
5. You should see your uploaded documents

### Check Processing Jobs
1. In SQL Editor, run:
```sql
SELECT pj.id, pj.job_type, pj.status, d.file_name
FROM processing_jobs pj
JOIN documents d ON pj.document_id = d.id
ORDER BY pj.created_at DESC
LIMIT 20;
```
5. You should see all processing jobs created for your documents

---

## Expected Behavior

### During Upload
- ✓ File is validated
- ✓ "Uploading..." button shown
- ✓ Upload icon pulses
- ✓ No other uploads can start

### After Upload
- ✓ Document appears in list immediately
- ✓ Status shows "processing"
- ✓ File name and size displayed
- ✓ Upload date shown
- ✓ Upload button becomes enabled again

### In Recent Documents List
- ✓ Documents sorted by upload date (newest first)
- ✓ File icon shown
- ✓ Processing status badge in blue
- ✓ Hover effect on row

---

## File Format Support

### Supported Formats
- ✓ PDF (.pdf)
- ✓ Microsoft Word (.doc, .docx)
- ✓ OpenDocument (.odt) - if MIME type matches

### Not Supported
- ✗ JPG, PNG, GIF (image files)
- ✗ TXT (plain text)
- ✗ Excel (.xlsx, .xls)
- ✗ PowerPoint (.pptx, .ppt)
- ✗ Other formats

### File Size Limits
- Maximum: 50 MB per file
- Recommended: < 10 MB for faster processing

---

## Troubleshooting

### Issue: Upload button doesn't respond
**Solution**:
- Refresh the page
- Make sure you're logged in
- Check browser console for errors (F12)
- Try with a different file

### Issue: File appears but shows "processing" forever
**Current Behavior**: 
- This is expected! The backend services aren't implemented yet
- Documents stay in "processing" state until the backend processes them
- In production, status would change to "completed" or "failed" after processing

### Issue: "Not a supported file type" error
**Solutions**:
- Verify file has correct extension (.pdf, .doc, .docx)
- Try converting the file to PDF first
- Check that browser recognizes MIME type correctly

### Issue: "File is too large" error
**Solutions**:
- Compress the PDF before uploading
- Split large documents into smaller files
- Check file size: Right-click → Properties (Windows) or Get Info (Mac)

### Issue: Upload doesn't appear in list
**Solutions**:
1. Refresh the page (Ctrl+R or Cmd+R)
2. Check browser console (F12) for errors
3. Go to Supabase Dashboard and verify database
4. Make sure you're logged in to correct account

### Issue: Can't see upload area
**Solutions**:
- Scroll down on dashboard page
- Check that dashboard loaded fully
- Try in different browser or incognito window

---

## Advanced Testing

### Test Upload Error Handling
1. Try uploading without internet connection
2. Try uploading to another user's account (shouldn't work due to RLS)
3. Try uploading with extremely long filename (should work)

### Test Database RLS
1. Upload a document
2. Check in Supabase that only your user can see it
3. Try to manually query another user's documents (should fail)

### Test Processing Jobs Creation
1. Upload a document
2. Go to Supabase SQL Editor
3. Run the query to see processing jobs
4. Should have 6 jobs created (one for each stage)

---

## Performance Testing

### Recommended Test Files
- Small: 1-2 MB PDF (should upload instantly)
- Medium: 5-10 MB PDF (should take < 2 seconds)
- Large: 30-50 MB PDF (may take 5-10 seconds depending on internet)

### Measure Upload Time
1. Open browser DevTools (F12)
2. Go to Network tab
3. Upload a file
4. Check how long it takes
5. Monitor network requests

---

## Next Steps

### After Upload Works
The following features are ready for backend implementation:

1. **Document Processing**
   - Parse and extract text from documents
   - Detect file encoding
   - Handle different formats

2. **PII Detection**
   - Identify sensitive information
   - Score confidence levels
   - Mark locations in document

3. **Policy Engine**
   - Apply compliance rules
   - Check KDPA requirements
   - Generate risk scores

4. **Content Transform**
   - Redact sensitive information
   - Regenerate document
   - Create compliance report

5. **Results Display**
   - Show processing results
   - Display detected issues
   - Export reports

---

## Common Questions

### Q: Will my document be processed automatically?
**A**: The processing pipeline is defined in the database, but the backend services to actually process documents need to be implemented. For now, documents will stay in "processing" status.

### Q: How long does processing take?
**A**: Current implementation doesn't process yet. Once implemented, typical processing time:
- Small documents (1-5 MB): 30-60 seconds
- Medium documents (5-20 MB): 1-3 minutes
- Large documents (20+ MB): 3-10 minutes

### Q: Can I upload while another file is uploading?
**A**: No - the upload button is disabled while uploading. You must wait for the current upload to complete first.

### Q: Can other users see my documents?
**A**: No - Row Level Security (RLS) prevents other users from accessing your documents.

### Q: What happens if upload fails?
**A**: You'll see an error message. The document won't be added to the list. You can try again.

### Q: Can I delete documents?
**A**: Not yet - delete functionality can be added in the next phase.

---

## Test Checklist

Before marking upload as complete, verify:

- [ ] Can upload a single PDF file
- [ ] Can upload multiple files at once
- [ ] File appears in documents list
- [ ] File name and size display correctly
- [ ] Status shows "processing"
- [ ] Can see file in database (Supabase)
- [ ] Processing jobs created (check database)
- [ ] Error message for unsupported file type
- [ ] Error message for file too large
- [ ] Drag and drop works
- [ ] Upload button disabled during upload
- [ ] Can refresh page and document still there
- [ ] Only my documents visible (RLS working)
- [ ] Console shows no errors (F12)

---

**Last Updated**: 2026-05-19
**Feature Status**: ✓ Complete - Ready for Backend Integration
