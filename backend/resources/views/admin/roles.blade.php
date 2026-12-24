@extends('layouts.admin')
@section('content')
    {{-- Give people a role. Controller: app/Http/Controllers/Admin/RoleController.php --}}
    <div class="container mt-5">
        <div class="row mt-5">
            <div class="col-12">
                <h3>Roles</h3>
                <p class="text-muted">
                    Choose what each person can do.
                    <strong>Department Admins</strong> are chosen on the
                    <a href="{{ route('showAssignForm') }}">Add department admin</a> page, because they also need a department.
                </p>

                <div class="row g-2 mb-4">
                    @foreach ($roles as $name => $role)
                        <div class="col-md">
                            <div class="border rounded p-2 h-100 small">
                                <strong>{{ $role['label'] }}</strong><br>
                                <span class="text-muted">{{ implode(', ', $role['permissions']) }}</span>
                            </div>
                        </div>
                    @endforeach
                </div>

                <div class="table-responsive">
                    <table class="table table-bordered table-striped align-middle">
                        <thead>
                            <tr>
                                <th>Full name</th>
                                <th>Registration number</th>
                                <th>Current role</th>
                                <th style="min-width: 260px">Change role</th>
                            </tr>
                        </thead>
                        <tbody>
                            @foreach ($users as $user)
                                @php
                                    $current = $user->getRoleNames()->first();
                                @endphp
                                <tr>
                                    <td>{{ $user->fullname }}</td>
                                    <td>{{ $user->registration_number }}</td>
                                    <td>
                                        {{ $current ? $roles[$current]['label'] : 'No role' }}
                                        @if ($current === 'department-admin')
                                            <span class="text-muted">({{ $user->adminDepartmentName() }})</span>
                                        @endif
                                    </td>
                                    <td>
                                        @if ($user->id === auth()->id())
                                            <span class="text-muted">This is you</span>
                                        @else
                                            <form method="POST" action="{{ route('admin.roles.update', $user) }}" class="d-flex gap-2">
                                                @csrf
                                                @method('PUT')
                                                <select name="role" class="form-select form-select-sm">
                                                    @foreach ($choices as $choice)
                                                        <option value="{{ $choice }}" @selected($choice === $current)>
                                                            {{ $roles[$choice]['label'] }}
                                                        </option>
                                                    @endforeach
                                                </select>
                                                <button type="submit" class="btn btn-primary btn-sm">Save</button>
                                            </form>
                                        @endif
                                    </td>
                                </tr>
                            @endforeach
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
@endsection
