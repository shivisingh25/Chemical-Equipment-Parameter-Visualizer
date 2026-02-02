from django.shortcuts import render

# Create your views here.
import pandas as pd
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(['POST'])
def upload_csv(request):
    # Get uploaded file
    file = request.FILES.get('file')

    if not file:
        return Response({"error": "No file uploaded"}, status=400)

    # Read CSV using pandas
    df = pd.read_csv(file)

    # Compute analytics
    summary = {
        "total_rows": len(df),
        "average_values": df.select_dtypes(include='number').mean().to_dict(),
        "equipment_type_count": df["Type"].value_counts().to_dict()
    }

    return Response(summary)
