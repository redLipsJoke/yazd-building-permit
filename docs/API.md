# API Documentation

## Base URL

```
http://localhost:3000/api
```

## Endpoints

### Requests

#### 1. Create New Permit Request

**POST** `/requests`

Create a new building permit request.

**Request Body:**
```json
{
  "owner": "علی رضائی",
  "address": "یزد - خیابان امام",
  "area": 150
}
```

**Response:**
```json
{
  "success": true,
  "message": "Request created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "owner": "علی رضائی",
    "address": "یزد - خیابان امام",
    "area": 150,
    "status": "ثبت اولیه",
    "fees": 15000000,
    "isPaid": false,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

**Status Codes:**
- `201` - Request created successfully
- `400` - Missing required fields
- `500` - Server error

---

#### 2. Get All Requests

**GET** `/requests`

Retrieve all permit requests (sorted by newest first).

**Query Parameters:**
- `status` (optional) - Filter by status
- `owner` (optional) - Filter by owner name
- `paid` (optional) - Filter by payment status (true/false)

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "owner": "علی رضائی",
      "address": "یزد - خیابان امام",
      "area": 150,
      "status": "ثبت اولیه",
      "fees": 15000000,
      "isPaid": false,
      "createdAt": "2024-01-15T10:30:00Z"
    },
    // ... more requests
  ]
}
```

**Status Codes:**
- `200` - Success
- `500` - Server error

---

#### 3. Get Specific Request

**GET** `/requests/:id`

Retrieve details of a specific permit request.

**Path Parameters:**
- `id` - Request ID

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "owner": "علی رضائی",
    "address": "یزد - خیابان امام",
    "area": 150,
    "status": "ثبت اولیه",
    "fees": 15000000,
    "isPaid": false,
    "notes": "در حال بررسی",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
}
```

**Status Codes:**
- `200` - Success
- `404` - Request not found
- `500` - Server error

---

#### 4. Update Request Status

**PATCH** `/requests/:id`

Update the status and notes of a permit request.

**Path Parameters:**
- `id` - Request ID

**Request Body:**
```json
{
  "status": "در حال بررسی",
  "notes": "نیاز به اطلاعات بیشتر"
}
```

**Valid Statuses:**
- `ثبت اولیه` - Initial registration
- `در حال بررسی` - Under review
- `نیاز به اصلاح` - Needs correction
- `تایید شده` - Approved
- `در انتظار پرداخت` - Awaiting payment
- `پرداخت شده` - Paid
- `صدور جواز` - Permit issued
- `رد شده` - Rejected

**Response:**
```json
{
  "success": true,
  "message": "Request updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "status": "در حال بررسی",
    "notes": "نیاز به اطلاعات بیشتر",
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

**Status Codes:**
- `200` - Success
- `404` - Request not found
- `500` - Server error

---

#### 5. Delete Request

**DELETE** `/requests/:id`

Delete a permit request.

**Path Parameters:**
- `id` - Request ID

**Response:**
```json
{
  "success": true,
  "message": "Request deleted successfully"
}
```

**Status Codes:**
- `200` - Success
- `404` - Request not found
- `500` - Server error

---

### Payment

#### 1. Process Payment

**POST** `/pay/:id`

Process fake payment for a permit request.

**Path Parameters:**
- `id` - Request ID

**Request Body:** (Empty)

**Response:**
```json
{
  "success": true,
  "message": "Payment processed successfully (FAKE)",
  "data": {
    "requestId": "507f1f77bcf86cd799439011",
    "amount": 15000000,
    "isPaid": true,
    "status": "پرداخت شده"
  }
}
```

**Status Codes:**
- `200` - Payment successful
- `400` - Invalid request status or already paid
- `404` - Request not found
- `500` - Server error

---

#### 2. Get Payment Information

**GET** `/pay/:id`

Get payment information for a permit request.

**Path Parameters:**
- `id` - Request ID

**Response:**
```json
{
  "success": true,
  "data": {
    "requestId": "507f1f77bcf86cd799439011",
    "owner": "علی رضائی",
    "area": 150,
    "fees": 15000000,
    "isPaid": true,
    "status": "پرداخت شده"
  }
}
```

**Status Codes:**
- `200` - Success
- `404` - Request not found
- `500` - Server error

---

## Fee Calculation

Fees are calculated based on area:
- **Formula**: Area × 100,000 Rials per square meter

**Example:**
- Area: 150 m²
- Fees: 150 × 100,000 = 15,000,000 Rials

---

## Example cURL Commands

### Create Request
```bash
curl -X POST http://localhost:3000/api/requests \
  -H "Content-Type: application/json" \
  -d '{
    "owner": "علی رضائی",
    "address": "یزد - خیابان امام",
    "area": 150
  }'
```

### Get All Requests
```bash
curl http://localhost:3000/api/requests
```

### Get Specific Request
```bash
curl http://localhost:3000/api/requests/507f1f77bcf86cd799439011
```

### Update Status
```bash
curl -X PATCH http://localhost:3000/api/requests/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "تایید شده",
    "notes": "تایید شده از سوی کارشناس"
  }'
```

### Process Payment
```bash
curl -X POST http://localhost:3000/api/pay/507f1f77bcf86cd799439011
```

### Get Payment Info
```bash
curl http://localhost:3000/api/pay/507f1f77bcf86cd799439011
```

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error information"
}
```

**Common Error Codes:**
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error
