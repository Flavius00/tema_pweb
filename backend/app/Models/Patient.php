<?php
declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Patient extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'age',
        'patient_id',
        'last_scan',
        'doctor_id',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'last_scan' => 'datetime',
            'age' => 'integer',
        ];
    }

    /**
     * A patient belongs to a doctor (User).
     */
    public function doctor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'doctor_id');
    }

    /**
     * A patient has many scans.
     */
    public function scans(): HasMany
    {
        return $this->hasMany(Scan::class);
    }

    /**
     * A patient has many observational notes.
     */
    public function notes(): HasMany
    {
        return $this->hasMany(Note::class);
    }

    /**
     * A patient can have multiple detected nodules in scans.
     */
    public function nodules(): HasMany
    {
        return $this->hasMany(Nodule::class);
    }
}
