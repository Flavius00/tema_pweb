<?php
declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Scan extends Model
{
    use HasFactory;

    protected $fillable = [
        'patient_id',
        'file_path',
    ];

    /**
     * Scanarea aparține unui pacient.
     */
    public function patient(): BelongsTo
    {
        return $this->belongsTo(Patient::class);
    }

    /**
     * O scanare poate avea unul sau mai mulți noduli detectați.
     */
    public function nodules(): HasMany
    {
        return $this->hasMany(Nodule::class);
    }
}
