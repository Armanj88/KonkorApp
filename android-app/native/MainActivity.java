package com.armanj88.konkor;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(KonkorNativePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
