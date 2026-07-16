# Test-Specific CSV Files

Each test file has its own CSV file in this directory to control which users run for that specific test.

## Structure

- **Location**: `testData/tests/`
- **Naming**: `{TestFileName}.csv` (e.g., `ModifyProfileTest.csv`)
- **Format**: Same as `userCredentials.csv` (phoneNumber, otp, userName)

## Current Test CSV Files

- `ModifyProfileTest.csv` - Users for Modify Profile tests
- `My99DashboardTest.csv` - Users for My99 Dashboard tests
- `AllProductsTest.csv` - Users for All Products tests
- `ManageListingActionTest.csv` - Users for Manage Listing Action tests
- `SubscriptionStatusTest.csv` - Users for Subscription Status tests
- `CreditUsageHistoryTest.csv` - Users for Credit Usage History tests
- `ManagePaymentTest.csv` - Users for Manage Payment tests
- `ListingTupleValidationTest.csv` - Users for Listing Tuple Validation tests
- `AllResponsesTest.csv` - Users for All Responses tests

## Default Users

Each CSV file contains these three users by default:

```csv
phoneNumber,otp,userName
1111111113,7982,Dealer
1111111112,7982,Owner
1111111116,7982,Builder
```

## How It Works

1. **Automatic Detection**: Test files automatically detect their CSV file based on the test file name
2. **Fallback**: If test-specific CSV doesn't exist, falls back to `testData/userCredentials.csv`
3. **Custom Override**: You can still override with `csvFilePath` option if needed

## Customizing Users for a Test

### Example 1: Remove Owner from a Test

Edit `testData/tests/ModifyProfileTest.csv`:

```csv
phoneNumber,otp,userName
1111111113,7982,Dealer
1111111116,7982,Builder
```

Now `ModifyProfileTest` will only run for Dealer and Builder.

### Example 2: Add a New User for a Specific Test

Edit `testData/tests/AllProductsTest.csv`:

```csv
phoneNumber,otp,userName
1111111113,7982,Dealer
1111111112,7982,Owner
1111111116,7982,Builder
1111111117,7982,Admin
```

Now `AllProductsTest` will run for Dealer, Owner, Builder, and Admin.

### Example 3: Run Only for Dealer

Edit `testData/tests/ManagePaymentTest.csv`:

```csv
phoneNumber,otp,userName
1111111113,7982,Dealer
```

Now `ManagePaymentTest` will only run for Dealer.

## Benefits

✅ **Test-Specific Control**: Each test can have different users
✅ **Easy Management**: Just edit the CSV file to change users
✅ **No Code Changes**: Modify users without touching test code
✅ **Version Control**: CSV files are tracked in git, easy to see changes
✅ **Flexible**: Can add/remove users per test as needed

## Notes

- CSV files must follow the same format as `userCredentials.csv`
- User names are case-sensitive
- Empty lines are automatically skipped
- If a CSV file is deleted, the test will fall back to the default CSV

