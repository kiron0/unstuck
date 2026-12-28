#include <bits/stdc++.h>
using namespace std;

struct Patient {
    int time, worry;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<Patient> patients(n);
    for (auto &p : patients) cin >> p.time >> p.worry;

    sort(patients.begin(), patients.end(), [](const Patient &a, const Patient &b) {
        return a.time * b.worry < b.time * a.worry;
    });

    long long now = 0, total = 0;
    for (const auto &p : patients) {
        now += p.time;
        total += now * p.worry;
    }

    cout << total << '\n';
}
