import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { pincode, weightInGrams = 500 } = await request.json();

    const cleanPincode = (pincode || '').toString().trim();

    if (!/^\d{6}$/.test(cleanPincode)) {
      return NextResponse.json(
        { serviceable: false, error: 'Please enter a valid 6-digit Indian PIN code' },
        { status: 400 }
      );
    }

    const isCoimbatore = cleanPincode.startsWith('641') || cleanPincode.startsWith('642');
    const isSouthIndia =
      cleanPincode.startsWith('60') ||
      cleanPincode.startsWith('61') ||
      cleanPincode.startsWith('62') ||
      cleanPincode.startsWith('63') ||
      cleanPincode.startsWith('64') ||
      cleanPincode.startsWith('56') ||
      cleanPincode.startsWith('57') ||
      cleanPincode.startsWith('67') ||
      cleanPincode.startsWith('68') ||
      cleanPincode.startsWith('69');

    let estimatedDays = '3 - 5 business days';
    let courierServices = [];

    if (isCoimbatore) {
      estimatedDays = '24 - 48 Hours (Fast-Track)';
      courierServices = [
        {
          name: 'TNF Local Coimbatore Express',
          rate: 0,
          estimatedTransit: '24 - 48 Hours',
          codAvailable: true,
          badge: 'Fastest from R.S. Puram Hub',
        },
        {
          name: 'BlueDart Express Air',
          rate: 40,
          estimatedTransit: '1 - 2 Days',
          codAvailable: true,
        },
      ];
    } else if (isSouthIndia) {
      estimatedDays = '2 - 3 business days';
      courierServices = [
        {
          name: 'BlueDart Express Air',
          rate: 50,
          estimatedTransit: '2 - 3 Days',
          codAvailable: true,
        },
        {
          name: 'Delhivery Surface',
          rate: 40,
          estimatedTransit: '3 - 4 Days',
          codAvailable: true,
        },
      ];
    } else {
      estimatedDays = '4 - 6 business days';
      courierServices = [
        {
          name: 'BlueDart Air Metro',
          rate: 70,
          estimatedTransit: '3 - 5 Days',
          codAvailable: true,
        },
        {
          name: 'Delhivery Express',
          rate: 60,
          estimatedTransit: '4 - 6 Days',
          codAvailable: true,
        },
      ];
    }

    return NextResponse.json({
      serviceable: true,
      pincode: cleanPincode,
      origin: 'Coimbatore, Tamil Nadu (641002)',
      estimatedTransitTime: estimatedDays,
      isLocalHub: isCoimbatore,
      availableCouriers: courierServices,
      cashOnDeliveryAvailable: true,
    });
  } catch {
    return NextResponse.json(
      { serviceable: false, error: 'Failed to verify PIN code serviceability' },
      { status: 500 }
    );
  }
}
