#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    priority_queue<pair<long long, long long>> left;
    long long longest = -1;
    while (n--) {
        long long place, height;
        cin >> place >> height;
        while (!left.empty() && place - left.top().second > k) left.pop();
        if (!left.empty()) longest = max(longest, left.top().first + place + height);
        left.push({height - place, place});
    }
    cout << longest << '\n';
}
