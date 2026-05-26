<?php
declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Nodule extends Model
{
    use HasFactory;

    protected $fillable = [
        'patient_id',
        'risk_status',
        'scan_id',
        'volume',
        'diameter',
        'coordonates',
        'confidance',
        'contrast',
        'gif_url',
    ];

    protected function casts(): array
    {
        return [
            'coordonates' => 'array',
        ];
    }

    /**
     * Nodulul aparține unui pacient.
     */
    public function patient(): BelongsTo
    {
        return $this->belongsTo(Patient::class);
    }

    /**
     * Nodulul a fost identificat într-o anumită scanare CT.
     */
    public function scan(): BelongsTo
    {
        return $this->belongsTo(Scan::class);
    }
}
