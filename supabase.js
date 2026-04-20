// ===== Supabase Client =====
const SUPABASE_URL = 'https://vyyqkisslaoimbabjwtz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5eXFraXNzbGFvaW1iYWJqd3R6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY0Mjg2NjcsImV4cCI6MjA5MjAwNDY2N30.3-U6qoSvok-K3o8RMdBzVweK881V_lk-o6Jo8do2-EQ';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ===== AUTH HELPERS =====
async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
        console.error('Login error:', error.message);
        return null;
    }
    return data;
}

async function signUp(email, password, fullName) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                full_name: fullName,
                location: 'metro-manila'
            }
        }
    });
    if (error) {
        console.error('Signup error:', error.message);
        return { error };
    }
    return { data };
}

async function signOut() {
    await supabase.auth.signOut();
    if (typeof currentUser !== 'undefined') currentUser = null;
    if (typeof updateAuthUI === 'function') updateAuthUI();
}

async function getSession() {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
}

async function getProfile(userId) {
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
    if (error) console.error('Profile error:', error.message);
    return data;
}

// ===== PRODUCT HELPERS =====
async function fetchProducts() {
    const { data, error } = await supabase
        .from('products')
        .select(`
            *,
            profiles:seller_id (full_name)
        `)
        .eq('status', 'active')
        .order('created_at', { ascending: false });
    if (error) {
        console.error('Fetch products error:', error.message);
        return [];
    }
    return data;
}

async function insertProduct(product) {
    const { data, error } = await supabase
        .from('products')
        .insert(product)
        .select()
        .single();
    if (error) {
        console.error('Insert product error:', error.message);
        return null;
    }
    return data;
}

// ===== ORDER HELPERS =====
async function createOrder(buyerId, items) {
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

    const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert({ buyer_id: buyerId, total_amount: total, status: 'pending' })
        .select()
        .single();

    if (orderError) {
        console.error('Order error:', orderError.message);
        return null;
    }

    const orderItems = items.map(item => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.qty,
        price_at_purchase: item.price
    }));

    const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

    if (itemsError) {
        console.error('Order items error:', itemsError.message);
        return null;
    }

    return order;
}
