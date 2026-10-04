
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,

    user_id INTEGER NOT NULL,

    order_id VARCHAR(255) NOT NULL UNIQUE,

    payment_id VARCHAR(255) DEFAULT NULL,

    amount NUMERIC(12, 2) NOT NULL,

    currency VARCHAR(10) DEFAULT 'INR',

    status VARCHAR(20) DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'SUCCESS', 'FAILED', 'REFUNDED')),

    method VARCHAR(50) DEFAULT NULL,

    razorpay_signature VARCHAR(255) DEFAULT NULL,

    receipt VARCHAR(255) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_payment_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
);

