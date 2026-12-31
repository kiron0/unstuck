#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b;
    cin >> n >> a >> b;
    vector<long long> total(n + 1), left(n + 1), right(n + 1);
    for (int i = 1; i <= n; i++) {
        cin >> total[i];
        total[i] += total[i - 1];
    }

    const long long never = -1e18;
    left[0] = never;
    for (int i = 1; i <= n; i++) left[i] = max(left[i - 1], i >= a ? total[i] - total[i - a] : never);
    right[n] = never;
    for (int i = n - 1; i >= 0; i--) right[i] = max(right[i + 1], i + a <= n ? total[i + a] - total[i] : never);

    long long most = 0;
    for (int end = b; end <= n; end++) {
        most = max(most, total[end] - total[end - b] + max(left[end - b], right[end]));
    }
    cout << most << '\n';
}
