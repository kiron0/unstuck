#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<int> houses(n);
    for (int& colour : houses) cin >> colour;

    map<int, int> count;
    long long photos = 0;
    int left = 0;
    for (int right = 0; right < n; right++) {
        count[houses[right]]++;
        while ((int)count.size() > k) {
            int colour = houses[left++];
            if (--count[colour] == 0) count.erase(colour);
        }
        photos += right - left + 1;
    }

    cout << photos << '\n';
}
