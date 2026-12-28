#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    array<long long, 30> holes{};
    for (int i = 0; i < n; i++) {
        int card;
        cin >> card;
        for (int place = 0; place < 30; place++) holes[place] += card >> place & 1;
    }

    long long total = 0;
    for (long long count : holes) total += count * (n - count);
    cout << total << '\n';
}
