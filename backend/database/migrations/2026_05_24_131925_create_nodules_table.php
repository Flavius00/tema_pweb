<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('nodules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('patient_id')->constrained('patients')->onDelete('cascade');
            $table->string("risk_status");
            $table->foreignId('scan_id')->constrained('scans')->onDelete('cascade');
            $table->string('volume');
            $table->string('diameter');
            $table->string('coordonates');
            $table->string('confidance');
            $table->string('contrast')->default('Ultravist');
            $table->string('gif_url');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('nodules');
    }
};
