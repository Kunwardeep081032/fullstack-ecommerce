
package com.eazybytes.eazystore.config;

import com.stripe.Stripe;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

@Configuration
@PropertySource("classpath:stripe.properties")
public class StripeConfig {

    @Value("${stripe.apikey}")
    private String apiKey;
//    sk_test_51Sc7JNDLt7AvGICjJu12IVxT3YbQ4zAWlgYSWL53UaC1Tc4bR0PE8iPQDPT382tjIwnssJdFrljMIHQMrGRRxYDC00rY93i96l

    @PostConstruct
    public void init() {
        Stripe.apiKey = apiKey;
    }
}