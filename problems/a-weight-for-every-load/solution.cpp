#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    size_t n, next = 0;
    long long most, reach = 0;
    cin >> n >> most;
    vector<long long> weights(n);
    for (long long &weight : weights) cin >> weight;
    sort(weights.begin(), weights.end());
    int bought = 0;
    while (reach < most) {
        if (next < n && weights[next] <= reach + 1) {
            reach += weights[next++];
        } else {
            reach += reach + 1;
            bought++;
        }
    }
    cout << bought << '\n';
}
