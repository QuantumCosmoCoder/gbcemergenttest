# Google Sheets Integration Guide for Form Submissions

This guide will help you set up Google Sheets integration for all form submissions (Contact, Prayer Requests, Newsletter, and Visit Planning).

## Prerequisites
- A Google account
- Google Cloud Console access

## Step 1: Create a Google Sheets Spreadsheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet called "GBC Form Submissions"
3. Create separate sheets for each form type:
   - Contact Forms
   - Prayer Requests
   - Newsletter Signups
   - Visit Planning
4. Note the Spreadsheet ID from the URL:
   `https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit`

## Step 2: Set Up Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select an existing one
3. Enable the Google Sheets API:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click "Enable"

## Step 3: Create Service Account Credentials

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "Service Account"
3. Fill in the service account details:
   - Name: "GBC Forms Integration"
   - Description: "Service account for form submissions to Google Sheets"
4. Click "Create and Continue"
5. Skip granting access (click "Continue")
6. Click "Done"
7. Find your new service account and click on it
8. Go to "Keys" tab
9. Click "Add Key" > "Create New Key"
10. Choose "JSON" format
11. Download the JSON file

## Step 4: Share Spreadsheet with Service Account

1. Open the JSON file you downloaded
2. Find the `client_email` field (looks like: `xxx@xxx.iam.gserviceaccount.com`)
3. Go back to your Google Sheets spreadsheet
4. Click "Share"
5. Paste the service account email
6. Give it "Editor" permissions
7. Click "Send"

## Step 5: Update Backend Configuration

1. Create a new file in `/app/backend/google_sheets_config.py`:

```python
import os
import json
from google.oauth2.service_account import Credentials
from googleapiclient.discovery import build

# Load service account credentials from environment
GOOGLE_CREDENTIALS = json.loads(os.environ.get('GOOGLE_SERVICE_ACCOUNT_JSON', '{}'))
SPREADSHEET_ID = os.environ.get('GOOGLE_SHEETS_SPREADSHEET_ID', '')

SCOPES = ['https://www.googleapis.com/auth/spreadsheets']

def get_sheets_service():
    """Get authenticated Google Sheets service."""
    credentials = Credentials.from_service_account_info(GOOGLE_CREDENTIALS, scopes=SCOPES)
    service = build('sheets', 'v4', credentials=credentials)
    return service

def append_to_sheet(sheet_name, values):
    """Append a row to the specified sheet."""
    try:
        service = get_sheets_service()
        body = {'values': [values]}
        result = service.spreadsheets().values().append(
            spreadsheetId=SPREADSHEET_ID,
            range=f'{sheet_name}!A:Z',
            valueInputOption='USER_ENTERED',
            body=body
        ).execute()
        return True
    except Exception as e:
        print(f"Error appending to sheet: {e}")
        return False
```

2. Install required package:
```bash
cd /app/backend
pip install google-auth google-auth-oauthlib google-auth-httplib2 google-api-python-client
pip freeze > requirements.txt
```

3. Update `/app/backend/.env` with your credentials:
```
GOOGLE_SERVICE_ACCOUNT_JSON='{"type": "service_account", "project_id": "...", ...}'
GOOGLE_SHEETS_SPREADSHEET_ID=your_spreadsheet_id_here
```

## Step 6: Update Backend Form Handlers

Update the form submission endpoints in `/app/backend/server.py` to also write to Google Sheets:

```python
from google_sheets_config import append_to_sheet
from datetime import datetime

@api_router.post("/forms/contact")
async def submit_contact_form(form: ContactForm):
    # Save to MongoDB
    submission = FormSubmission(form_type="contact", data=form.model_dump())
    doc = submission.model_dump()
    doc['submitted_at'] = doc['submitted_at'].isoformat()
    await db.form_submissions.insert_one(doc)
    
    # Append to Google Sheets
    append_to_sheet('Contact Forms', [
        datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
        form.name,
        form.email,
        form.phone or '',
        form.message
    ])
    
    return {"message": "Contact form submitted successfully"}

# Similar updates for prayer, newsletter, and visit forms
```

## Sheet Headers

Set up the following headers in each sheet:

### Contact Forms
| Timestamp | Name | Email | Phone | Message |

### Prayer Requests
| Timestamp | Name | Email | Prayer Request | Is Public |

### Newsletter Signups
| Timestamp | Email | Name |

### Visit Planning
| Timestamp | Name | Email | Phone | Visit Date | Group Size | Message |

## Testing

After setup, test each form:
1. Submit a contact form
2. Submit a prayer request
3. Subscribe to newsletter
4. Plan a visit

Check your Google Sheets to verify data is being written correctly.

## Troubleshooting

- **Permission Denied**: Ensure the service account email has Editor access to the spreadsheet
- **API Not Enabled**: Verify Google Sheets API is enabled in Google Cloud Console
- **Invalid Credentials**: Check that the JSON credentials are correctly formatted in the .env file
- **Sheet Not Found**: Verify sheet names match exactly (case-sensitive)

## Security Notes

- Never commit the service account JSON file to version control
- Store credentials securely in environment variables
- Regularly rotate service account keys
- Only grant minimum required permissions
