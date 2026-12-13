function runCopyExperiment() {
    const originalOrder = {
        id: 'ORD-100',
        createdAt: new Date(),
        customer: {
            name: 'Олена',
            address: { city: 'Київ' }
        },
        extraNote: undefined
    };

    const shallowCopy = { ...originalOrder };
    shallowCopy.customer.address.city = 'Львів';
    console.log('Оригінал після зміни shallowCopy:', originalOrder.customer.address.city);
    originalOrder.customer.address.city = 'Київ';

    const jsonCopy = JSON.parse(JSON.stringify(originalOrder));
    console.log('JSON createdAt instanceof Date:', jsonCopy.createdAt instanceof Date);
    console.log('JSON has extraNote:', Object.hasOwn(jsonCopy, 'extraNote'));

    const deepCopy = structuredClone(originalOrder);
    deepCopy.customer.address.city = 'Одеса';
    console.log('Оригінал після зміни deepCopy:', originalOrder.customer.address.city);
    console.log('deepCopy createdAt instanceof Date:', deepCopy.createdAt instanceof Date);
    console.log('deepCopy has extraNote:', Object.hasOwn(deepCopy, 'extraNote'));
}

function toSnakeCase(str) {
    return String(str).replace(/([A-Z])/g, '_$1').toLowerCase();
}

function convertKeysToSnakeCase(data) {
    if (Array.isArray(data)) {
        return data.map(item => convertKeysToSnakeCase(item));
    }
    if (data !== null && typeof data === 'object' && !(data instanceof Date)) {
        return Object.fromEntries(
            Object.entries(data).map(([key, value]) => [
                toSnakeCase(key),
                convertKeysToSnakeCase(value)
            ])
        );
    }
    return data;
}

function toCamelCase(str) {
    return String(str).replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
}

function convertKeysToCamelCase(data) {
    if (Array.isArray(data)) {
        return data.map(item => convertKeysToCamelCase(item));
    }
    if (data !== null && typeof data === 'object' && !(data instanceof Date)) {
        return Object.fromEntries(
            Object.entries(data).map(([key, value]) => [
                toCamelCase(key),
                convertKeysToCamelCase(value)
            ])
        );
    }
    return data;
}

function deepFreeze(targetObject) {
    if (targetObject === null || typeof targetObject !== 'object') {
        return targetObject;
    }
    const propNames = Object.getOwnPropertyNames(targetObject);
    for (const name of propNames) {
        const propValue = targetObject[name];
        if (propValue !== null && typeof propValue === 'object') {
            deepFreeze(propValue);
        }
    }
    return Object.freeze(targetObject);
}

function diffObjects(prevObj, nextObj) {
    const changes = {};
    const allKeys = new Set([
        ...Object.keys(prevObj || {}),
        ...Object.keys(nextObj || {})
    ]);

    for (const key of allKeys) {
        const hadPrev = Object.hasOwn(prevObj || {}, key);
        const hadNext = Object.hasOwn(nextObj || {}, key);
        const prevVal = hadPrev ? prevObj[key] : undefined;
        const nextVal = hadNext ? nextObj[key] : undefined;

        if (prevVal !== nextVal) {
            changes[key] = nextVal;
        }
    }
    return changes;
}

class OrderProcessingService {
    constructor(options = {}) {
        const {
            currency = 'USD',
            defaultPromoDiscount = 10,
            allowedPaymentMethods = ['card', 'cash', 'apple_pay']
        } = options;

        this.currency = currency;
        this.defaultPromoDiscount = defaultPromoDiscount;
        this.allowedPaymentMethods = Object.freeze([...allowedPaymentMethods]);
    }

    sanitizeProductForCart(product) {
        const cloned = structuredClone(product);
        const { description, rating, ...cartSnapshot } = cloned;
        return cartSnapshot;
    }

    buildOrderDTO(rawFormData, rawCartItems) {
        const clonedCart = structuredClone(Array.isArray(rawCartItems) ? rawCartItems : []);

        const {
            clientName: rawName = '',
            clientPhone: rawPhone = '',
            clientEmail: rawEmail = '',
            deliveryMethod: rawDelivery = 'nova_poshta',
            deliveryCity: rawCity = '',
            paymentMethod: rawPayment = 'card',
            orderPromo: rawPromo = '',
            orderComment: rawComment = ''
        } = rawFormData || {};

        const cleanName = String(rawName).trim().replace(/\s+/g, ' ');
        const cleanPhone = String(rawPhone).replace(/[\s\(\)\-]/g, '');
        const cleanEmail = String(rawEmail).trim().toLowerCase();
        const cleanCity = String(rawCity).trim();
        const cleanPromo = String(rawPromo).trim().toUpperCase();
        const cleanComment = String(rawComment).trim();
        const normalizedPayment = this.allowedPaymentMethods.includes(rawPayment)
            ? rawPayment
            : this.allowedPaymentMethods[0];

        const normalizedItems = clonedCart.map(item => {
            const quantity = Number(item.quantity) || 1;
            const unitPrice = Number(item.price) || 0;
            const lineTotal = Number((unitPrice * quantity).toFixed(2));
            return {
                productId: item.id,
                productTitle: item.title,
                productCategory: item.category ?? 'general',
                quantity,
                unitPrice: Number(unitPrice.toFixed(2)),
                lineTotal
            };
        });

        const subtotalAmount = Number(
            normalizedItems.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2)
        );
        const discountPercent = cleanPromo === 'SALE10' ? this.defaultPromoDiscount : 0;
        const discountAmount = Number(((subtotalAmount * discountPercent) / 100).toFixed(2));
        const finalAmount = Number(Math.max(0, subtotalAmount - discountAmount).toFixed(2));

        const rawDTO = {
            orderMeta: {
                currency: this.currency,
                createdAt: new Date().toISOString(),
                deliveryMethod: rawDelivery,
                deliveryCity: cleanCity || null,
                paymentMethod: normalizedPayment,
                promoCode: cleanPromo || null,
                comment: cleanComment || null
            },
            customerInfo: {
                fullName: cleanName,
                phone: cleanPhone,
                email: cleanEmail
            },
            orderItems: normalizedItems,
            pricingSummary: {
                subtotalAmount,
                discountPercent,
                discountAmount,
                finalAmount
            }
        };

        const cleanedMeta = Object.fromEntries(
            Object.entries(rawDTO.orderMeta).filter(([, value]) => value !== null)
        );

        const preparedDTO = {
            ...rawDTO,
            orderMeta: cleanedMeta
        };

        const snakeCaseDTO = convertKeysToSnakeCase(preparedDTO);
        return deepFreeze(snakeCaseDTO);
    }

    prepareRequestPayload(orderDTO) {
        return JSON.stringify(orderDTO, null, 2);
    }

    parseServerResponse(rawJsonResponse) {
        try {
            const parsed = typeof rawJsonResponse === 'string'
                ? JSON.parse(rawJsonResponse)
                : rawJsonResponse;

            if (!parsed || typeof parsed !== 'object') {
                return { ok: false, orderId: null, status: 'invalid_response', message: 'Порожня відповідь сервера' };
            }

            const hasOrderId = Object.hasOwn(parsed, 'order_id') || Object.hasOwn(parsed?.data ?? {}, 'order_id');
            const orderId = parsed?.order_id ?? parsed?.data?.order_id ?? null;
            const status = parsed?.status ?? parsed?.data?.status ?? (hasOrderId ? 'created' : 'unknown');
            const message = parsed?.message ?? 'Замовлення оброблено';

            return {
                ok: Boolean(hasOrderId || parsed?.success === true),
                orderId,
                status,
                message
            };
        } catch (error) {
            return {
                ok: false,
                orderId: null,
                status: 'parse_error',
                message: error?.message ?? 'Помилка розбору JSON'
            };
        }
    }
}